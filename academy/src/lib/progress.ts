import { emptyProgress, parseProgress, type GuestProgress } from "./progress-model";

const databaseName = "vector-school.academy";
const storeName = "progress";
const progressKey = "guest";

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

export async function readProgress(): Promise<GuestProgress> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = db.transaction(storeName).objectStore(storeName).get(progressKey);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      try {
        resolve(request.result ? parseProgress(request.result) : emptyProgress());
      } catch (error) {
        reject(error);
      }
    };
  });
}

export async function writeProgress(update: (previous: GuestProgress) => GuestProgress): Promise<GuestProgress> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, "readwrite");
    const store = transaction.objectStore(storeName);
    const request = store.get(progressKey);
    let result: GuestProgress;

    transaction.onabort = () => reject(transaction.error ?? new Error("Progress could not be saved."));
    transaction.oncomplete = () => resolve(result);
    request.onsuccess = () => {
      try {
        result = update(request.result ? parseProgress(request.result) : emptyProgress());
        store.put(result, progressKey);
      } catch (error) {
        transaction.abort();
        reject(error);
      }
    };
  });
}

export async function resetProgress(): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(storeName, "readwrite");
    transaction.onabort = () => reject(transaction.error ?? new Error("Progress could not be reset."));
    transaction.oncomplete = () => resolve();
    transaction.objectStore(storeName).delete(progressKey);
  });
}
