import { emptyProgress, parseProgress, type GuestProgress } from "./progress-model";
import { addLegacyBackup, type LegacyBackup } from "./legacy-progress";

const databaseName = "vector-school.academy";
const storeName = "progress";
const progressKey = "guest";
const legacyKey = "original-school-backups";
export const progressChange = "academy-progress-change";

let database: Promise<IDBDatabase> | undefined;

function openDatabase() {
  if (database) return database;
  database = new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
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

export function readProgress() {
  return readStored(progressKey, readGuestValue);
}

export async function writeProgress(update: (previous: GuestProgress) => GuestProgress) {
  const written = await updateStored(progressKey, readGuestValue, update);
  window.dispatchEvent(new Event(progressChange));
  return written;
}

export function readLegacyBackups() {
  return readStored(legacyKey, readLegacyValue);
}

export function saveLegacyBackup(backup: LegacyBackup) {
  return updateStored(legacyKey, readLegacyValue, current => addLegacyBackup(current, backup));
}

export async function resetProgress(key = progressKey): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, "readwrite");
    transaction.onabort = () => reject(transaction.error ?? new Error("Progress could not be reset."));
    transaction.oncomplete = () => resolve();
    transaction.objectStore(storeName).delete(key);
  });
}

export function clearLegacyArchive() {
  return resetProgress(legacyKey);
}
